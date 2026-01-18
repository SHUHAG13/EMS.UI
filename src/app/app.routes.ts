import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Header } from './header/header';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { EmployeeForm } from './employee-form/employee-form';
import { EmployeeList } from './employee-list/employee-list';
import { DepartmentComponent } from './department-component/department-component';
import { DesignationComponent } from './designation-component/designation-component';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'login',component:Login},
    {
        path:'',
        component:Header,
        children:[
            {
                path:'dashboard',
                component:DashboardComponent
            },
            {
                path:'new-employee',
                component:EmployeeForm
            },
            {
                path:'employee-list',
                component:EmployeeList
            },
            {
                path:'dashboard',
                component:DashboardComponent
            },
            {
                path:'departments',
                component:DepartmentComponent
            },
            {
                path:'designation',
                component:DesignationComponent
            }
        ]
    }
];

