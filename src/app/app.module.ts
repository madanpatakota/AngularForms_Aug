import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { RegistraionFormComponent } from './registraion-form/registraion-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TdapproachComponent } from './tdapproach/tdapproach.component';
import { ReactiveapproachComponent } from './reactiveapproach/reactiveapproach.component';

@NgModule({
  declarations: [
    AppComponent,
    RegistraionFormComponent,
    TdapproachComponent,
    ReactiveapproachComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
