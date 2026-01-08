import {Injectable} from "@angular/core";
import { HttpClient } from "@angular/common/http";
import {BehaviorSubject, Observable} from "rxjs";
import {User} from "./model/user.model";
import {tap} from "rxjs/operators";




@Injectable()
export class AuthService {

    private userSubject = new BehaviorSubject<User | null>(null);
    public user$ = this.userSubject.asObservable();

    constructor(private http:HttpClient) {
        const userProfile = localStorage.getItem("user");
        if (userProfile) {
            this.userSubject.next(JSON.parse(userProfile));
        }
    }

    login(email:string, password:string): Observable<User> {
        return this.http.post<User>('/api/login', {email, password})
            .pipe(
                tap(user => {
                    localStorage.setItem('user', JSON.stringify(user));
                    this.userSubject.next(user);
                })
            );
    }

    logout() {
        localStorage.removeItem('user');
        this.userSubject.next(null);
    }

    isLoggedIn(): boolean {
        return !!this.userSubject.value;
    }

}
