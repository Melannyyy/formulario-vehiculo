import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonText } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton, IonText
  ]
})
export class HomePage implements OnInit {
  
  vehiculoForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.vehiculoForm = this.fb.group({
      marca: ['', [Validators.required]],
      
      // Año: Solo números y mínimo 4 dígitos
      anio: ['', [
        Validators.required, 
        Validators.pattern('^[0-9]*$'), 
        Validators.minLength(4)
      ]],
      
      // Placa: 3 letras y 4 números (Ej: ABC1234)
      placa: ['', [
        Validators.required, 
        Validators.pattern('^[a-zA-Z]{3}[0-9]{4}$')
      ]]
    });
  }

  registrarVehiculo() {
    if (this.vehiculoForm.valid) {
      console.log('--- Vehículo Registrado Exitosamente ---');
      console.log('Datos del formulario:', this.vehiculoForm.value);
      this.vehiculoForm.reset();
    }
  }
}