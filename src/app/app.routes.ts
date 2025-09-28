import { Routes } from '@angular/router';
import { UserForm } from './user-form/user-form';
import { User } from './user/user';

export const routes: Routes = [
    {
        path: "user_form",
        component: UserForm
    },
    {
        path: "user",
        component: User
    }
];
