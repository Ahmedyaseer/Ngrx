import {AfterViewInit, ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Course} from '../model/course';
import {Observable, BehaviorSubject, combineLatest} from 'rxjs';
import {Lesson} from '../model/lesson';
import {map} from 'rxjs/operators';
import {CoursesHttpService} from '../services/courses-http.service';
import {CoursesService} from '../services/courses.service';


@Component({
    selector: 'course',
    templateUrl: './course.component.html',
    styleUrls: ['./course.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class CourseComponent implements OnInit {

    course$: Observable<Course>;

    loading$ = new BehaviorSubject<boolean>(false);

    lessons$ = new BehaviorSubject<Lesson[]>([]);

    displayedColumns = ['seqNo', 'description', 'duration'];

    nextPage = 0;

    courseUrl: string;

    constructor(
        private coursesService: CoursesService,
        private coursesHttpService: CoursesHttpService,
        private route: ActivatedRoute) {

    }

    ngOnInit() {

        this.courseUrl = this.route.snapshot.paramMap.get('courseUrl');

        this.course$ = this.coursesService.courses$
            .pipe(
                map(courses => courses.find(course => course.url == this.courseUrl))
            );

    }

    loadLessonsPage(course: Course) {
        this.loading$.next(true);
        this.coursesHttpService.findLessons(course.id, this.nextPage, 3)
            .subscribe(lessons => {
                const currentLessons = this.lessons$.value;
                this.lessons$.next([...currentLessons, ...lessons]);
                this.loading$.next(false);
            });

        this.nextPage += 1;
    }

}
