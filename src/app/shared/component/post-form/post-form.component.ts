import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ICard } from '../../modules/postcard';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  
  @Input() getEdit!:ICard

isInEditMode:boolean=false

@Input() getpost!:Array<ICard>

@ViewChild('cardform') cardform!:NgForm

@Output() emitAddPost:EventEmitter<ICard>=new EventEmitter<ICard>()
@Output() emitUpdatePost:EventEmitter<ICard>=new EventEmitter<ICard>()
  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getEdit'].currentValue){
      this.cardform.form.patchValue(this.getEdit)
      this.isInEditMode=true
    }
  }

  ngOnInit(): void {
  }
  onsubmit(){
    if(this.cardform.valid){
      let New_post={
        ...this.cardform.value,
        Id:Date.now().toString()
      }
      this.emitAddPost.emit(New_post)
      this.cardform.reset()
    }
  }

  OnUpadetPost(){
    if(this.cardform.valid){
      let Upd_Obj:ICard={
        ...this.cardform.value,
        id:this.getEdit.id
      }
        this.emitUpdatePost.emit(Upd_Obj)
        this.cardform.reset()
        this.isInEditMode=false
    }
  }

}
