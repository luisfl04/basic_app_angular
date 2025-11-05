import { Injectable } from "@angular/core";


@Injectable({providedIn: 'root'})
export class HandlingStringService{
    toUppercaseString(string: string): string {
        const upper_string = string.toUpperCase();
        return upper_string;
    }
}