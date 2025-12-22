import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../services/toast-service/toast.service';
import {
  ToastComponent,
  ToastHeaderComponent,
  ToastBodyComponent,
  ToasterComponent
} from '@coreui/angular';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [
    CommonModule,
    ToasterComponent,
    ToastComponent,
    ToastHeaderComponent,
    ToastBodyComponent
  ],
  templateUrl: './toast-container.component.html',
  styleUrl: './toast-container.component.scss'
})
export class ToastContainerComponent implements OnInit {
  toastService = inject(ToastService);
  toasts$ = this.toastService.toasts$;

  ngOnInit() {
    this.toasts$.subscribe(toasts => {
      console.log('ToastContainer received toasts:', toasts);
    });
  }
}
