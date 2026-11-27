import { NgFor } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
selector: 'app-menu',
imports: [RouterLink,CommonModule],// necesario para *ngFor, *ngIf, etc.
templateUrl: './menu.html',
styleUrl: './menu.css'
})
export class Menu implements OnInit {
rutas = [
{ name: 'Home', path: '/home' },
{ name: 'About', path: '/about' },
{ name: 'Contact', path: '/contact' },
];
constructor() {}
ngOnInit(): void {
// Initialization logic can go here
}
}
