import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ICard } from '../../modules/postcard';
import { MatDialogConfig } from '@angular/material/dialog';
import { MatDialogComponent } from '../mat-dialog/mat-dialog.component';
@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {



  
  @Input() getpost!:Array<ICard>
isInEditMode:boolean=false
@Output() emitRemovePost:EventEmitter<string>=new EventEmitter<string>()
@Output() emitEditPost:EventEmitter<ICard>=new EventEmitter<ICard>()
  constructor(
    private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  OnRemove(removepost:string){
    let matConfig=new MatDialogConfig()
    matConfig.width='400px';
    matConfig.disableClose=true,
    matConfig.data=`Are you sure do you want to remove this post!!!`
    let newconfig=this._matDialog.open(MatDialogComponent,matConfig)
    newconfig.afterClosed()
    .subscribe(isConfirmed=>{
      if(isConfirmed){
        this.emitRemovePost.emit(removepost)
      }
    })
  }

  OnEditPost(post:ICard){
      this.emitEditPost.emit(post)
  }


 
}
