import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-tdapproach',
  templateUrl: './tdapproach.component.html',
  styleUrls: ['./tdapproach.component.css']
})
export class TdapproachComponent {

  studentRegistrionForm = {
    firstname:"",
    password:""
  }

  // firstName="";
  // password="";


 //studetndetails needs the discussions
  DetailsAboutStudentName(registrationForm:any) {
    console.log(registrationForm);
  }

  // DetailsAboutForm(registrationForm: any) {
  //   console.log(registrationForm);
  // }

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
