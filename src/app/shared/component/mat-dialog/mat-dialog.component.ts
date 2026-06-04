import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-mat-dialog',
  templateUrl: './mat-dialog.component.html',
  styleUrls: ['./mat-dialog.component.scss']
})
export class MatDialogComponent implements OnInit {

 ganesh!:string
  constructor(
    private _matDialog:MatDialogRef<MatDialogComponent>,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) { }

  ngOnInit(): void {
  }

  OnClick(flag:boolean){
      this._matDialog.close(flag)
  }


}
