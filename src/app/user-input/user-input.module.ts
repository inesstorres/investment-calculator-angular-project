import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { UserInputComponent } from './user-input.component';

@NgModule({
  declarations: [UserInputComponent],
  imports: [BrowserModule, FormsModule],
  exports: [UserInputComponent],
})
export class UserInputModule {}
