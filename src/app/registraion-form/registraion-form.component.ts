import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-registraion-form',
  templateUrl: './registraion-form.component.html',
  styleUrls: ['./registraion-form.component.css'],
})
export class RegistraionFormComponent {
  //studetndetails needs the discussions
  DetailsAboutStudentName(
    studetndetails: NgModel,
    stuEmail: NgModel,
    studentMessage: NgModel,
    studentPassword:NgModel
  ) {
    // console.log(studetndetails);       // objecgt
    // console.log(studetndetails.errors)  // errors
    // console.log(stuEmail);       // objecgt
    // console.log(stuEmail.errors)  // errors

    //console.log(studentMessage);
    console.log(studentPassword);
  }

  DetailsAboutForm(registrationForm: any) {
    console.log(registrationForm);
  }

  optionsList = [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 1,
    },
  ];
}
