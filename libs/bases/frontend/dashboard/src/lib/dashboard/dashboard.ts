import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '@bases/shared';

@Component({
  imports: [RouterOutlet, Navbar],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
