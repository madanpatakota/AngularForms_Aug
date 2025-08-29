import { Component } from '@angular/core';
import { FormControl, FormGroup, NgForm , Validators} from '@angular/forms';

@Component({
  selector: 'app-reactiveapproach',
  templateUrl: './reactiveapproach.component.html',
  styleUrls: ['./reactiveapproach.component.css']
})
export class ReactiveapproachComponent {


  //formgroup = collection of form controls

  studentForm = new FormGroup({
     studentCode : new FormControl('' , [Validators.minLength(3),Validators.email,Validators.pattern('^[A-Z]{3}[0-9]{3}$')]),
     firstname : new FormControl('',[Validators.required , Validators.minLength(3)]),
     lastname  : new FormControl('',[Validators.required , Validators.minLength(3)]),
     studentemail     : new FormControl('',[Validators.required ,Validators.required , Validators.email])
  })

  evtClick(){
     console.log(this.studentForm);
  }




  //Compies

  //text -> //gmail.com please enter only 1,2 3 4 ,   M adan M    ohan    reddy only

  //spaces is their only enter name without any spaces


} 



// //pipes and custom direcigve


// nstyle ngclass ngfor ngif  and page life cycle hooks