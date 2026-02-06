import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-driven-form',
  standalone : true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-driven-form.html',
  styleUrl: './template-driven-form.css',
})
export class TemplateDrivenForm {
  user = {
    name : '',
    email : ''
  };

  onSubmit(form : any){
    if(form.valid){
      console.log('Form Data : ', this.user);
      alert('OTP sent to ' + this.user.email);
    }
    else{
      Object.keys(form.controls).forEach(key => { form.controls[key].markAsTouched()});
    }
  }
}
