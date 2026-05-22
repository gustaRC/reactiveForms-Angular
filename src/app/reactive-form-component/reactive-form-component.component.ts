import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form-component',
  templateUrl: './reactive-form-component.component.html',
  styleUrls: ['./reactive-form-component.component.scss']
})
export class ReactiveFormComponent implements OnInit {

  constructor(private formBuilder: FormBuilder) { }

  cadastroForm: FormGroup = this.formBuilder.group({
    nome: ['', Validators.required],
    sobrenome: ['', [Validators.required, Validators.minLength(5)]]
  })

  ngOnInit(): void {
  }

  submitForm() {
    if(this.cadastroForm.valid) {
      console.log(this.cadastroForm.value)
    }
  }

}
