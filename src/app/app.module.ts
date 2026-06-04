import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import { GanaDashboardComponent } from './shared/component/gana-dashboard/gana-dashboard.component';
import { PostFormComponent } from './shared/component/post-form/post-form.component';
import { MatDialogComponent } from './shared/component/mat-dialog/mat-dialog.component';
import {MatButtonModule}  from '@angular/material/button';
import {MatIconModule}  from '@angular/material/icon';
import {MatSnackBarModule}  from '@angular/material/snack-bar';
import {MatDialogModule}  from '@angular/material/dialog';
import {FormsModule} from '@angular/forms'
@NgModule({
  declarations: [
    AppComponent,
    PostCardComponent,
    GanaDashboardComponent,
    PostFormComponent,
    MatDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    FormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
