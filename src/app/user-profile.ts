import { Component,signal } from "@angular/core";

@Component({
    selector: 'user-profile',
    template: `
        <h1> Este é o titulo de meu componente</h1>
    `
})
export class UserProfile{
      protected readonly title = signal('other-page');
}