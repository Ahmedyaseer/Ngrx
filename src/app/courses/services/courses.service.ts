import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {Course} from '../model/course';
import {CoursesHttpService} from './courses-http.service';
import {tap} from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class CoursesService {

    private coursesSubject = new BehaviorSubject<Course[]>([]);
    public courses$ = this.coursesSubject.asObservable();

    private loadingSubject = new BehaviorSubject<boolean>(false);
    public loading$ = this.loadingSubject.asObservable();

    constructor(private coursesHttp: CoursesHttpService) {
    }

    loadAllCourses(): Observable<Course[]> {
        this.loadingSubject.next(true);
        return this.coursesHttp.findAllCourses()
            .pipe(
                tap(courses => {
                    this.coursesSubject.next(courses);
                    this.loadingSubject.next(false);
                })
            );
    }

    updateCourse(courseId: string | number, changes: Partial<Course>): Observable<any> {
        return this.coursesHttp.saveCourse(courseId, changes)
            .pipe(
                tap(() => {
                    const courses = this.coursesSubject.value;
                    const index = courses.findIndex(c => c.id == courseId);
                    if (index !== -1) {
                        const updatedCourses = [...courses];
                        updatedCourses[index] = {...updatedCourses[index], ...changes};
                        this.coursesSubject.next(updatedCourses);
                    }
                })
            );
    }

    deleteCourse(courseId: string | number): Observable<any> {
        return this.coursesHttp.deleteCourse(courseId)
            .pipe(
                tap(() => {
                    const courses = this.coursesSubject.value;
                    const updatedCourses = courses.filter(c => c.id !== courseId);
                    this.coursesSubject.next(updatedCourses);
                })
            );
    }

}
