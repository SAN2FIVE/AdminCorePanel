import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IconDirective } from '@coreui/icons-angular';
import {
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  CardGroupComponent,
  ColComponent,
  ContainerComponent,
  FormControlDirective,
  FormDirective,
  InputGroupComponent,
  InputGroupTextDirective,
  RowComponent,
  TooltipDirective
} from '@coreui/angular';

import { ToastService } from '../../../services/toast-service/toast.service';
import { ToastContainerComponent } from '../../../components/toast-container/toast-container/toast-container.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [
    ContainerComponent,
    RowComponent,
    ColComponent,
    CardGroupComponent,
    CardComponent,
    CardBodyComponent,
    FormDirective,
    InputGroupComponent,
    InputGroupTextDirective,
    IconDirective,
    FormControlDirective,
    ButtonDirective,
    FormControlDirective,
    ButtonDirective,
    FormsModule,
    ToastContainerComponent,
    TooltipDirective
  ]
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(
    private router: Router,
    private toastService: ToastService
  ) { }

  onLogin() {
    if (this.username === 'admin' && this.password === 'password') {
      this.toastService.show('Success', 'Login successful!', { color: 'success' });
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1000);
    } else {
      this.toastService.show('Error', 'Invalid credentials', { color: 'danger' });
    }
  }
}
