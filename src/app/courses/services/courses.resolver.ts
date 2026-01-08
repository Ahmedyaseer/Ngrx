import {Injectable} from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import {Observable} from 'rxjs';
import {CoursesService} from './courses.service';
import {filter, first, tap} from 'rxjs/operators';


@Injectable()
export class CoursesResolver  {

    constructor(private coursesService: CoursesService) {

    }

    resolve(route: ActivatedRouteSnapshot,
            state: RouterStateSnapshot): Observable<any> {

        return this.coursesService.courses$
            .pipe(
                tap(courses => {
                    if (courses.length === 0) {
                       this.coursesService.loadAllCourses().subscribe();
                    }
                }),
                filter(courses => courses.length > 0),
                first()
            );

    }

}
