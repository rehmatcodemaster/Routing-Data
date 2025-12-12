import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {

  constructor(private router: Router) {}

 gotoProfile() {
  this.router.navigate(
    ['profile'],
    { queryParams: { name: 'Salman askry' } }
  );
}

}
