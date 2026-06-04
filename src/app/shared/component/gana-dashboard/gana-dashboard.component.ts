import { Component, Input, OnInit } from '@angular/core';
import { ICard } from '../../modules/postcard';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-gana-dashboard',
  templateUrl: './gana-dashboard.component.html',
  styleUrls: ['./gana-dashboard.component.scss']
})
export class GanaDashboardComponent implements OnInit {

  

  
   editObj!:ICard

  @Input() getEdit!:Array<ICard> 

PostArr:Array<ICard>= [
  {
    id: '111',
    title: 'Angular',
    content: 'Angular is a powerful TypeScript-based framework used to build dynamic and scalable web applications.'
  },
  {
    id: '112',
    title: 'Express JS',
    content: 'Express JS is a lightweight web framework for Node JS that helps create APIs and web applications efficiently.'
  },
  {
    id: '113',
    title: 'React',
    content: 'React is a popular JavaScript library used for building interactive user interfaces and single-page applications.'
  },
  {
    id: '114',
    title: 'MongoDB',
    content: 'MongoDB is a NoSQL database that stores data in flexible JSON-like documents for better scalability.'
  },
  {
    id: '115',
    title: 'Node Js',
    content: 'Node JS is a JavaScript runtime environment that allows developers to build fast server-side applications.'
  },
  {
    id: '116',
    title: 'TypeScript ',
    content:'TypeScript is a superset of JavaScript developed by Microsoft that adds static typing, interfaces, classes, decorators, and other advanced features to JavaScript.'
  }
];
  constructor(
    private _snackbar:SnackBarService
  ) { }

  ngOnInit(): void {
  }

  getAddPost(post:ICard){
    this.PostArr.push(post)
    this._snackbar.opensnackbar(`The Post ${post.title} is Added Successfully!!!`)
  }
  
  getRemovePost(removePost:string){
    let get_index=this.PostArr.findIndex(t=>t.id===removePost)
  let remove=  this.PostArr.splice(get_index,1)
    this._snackbar.opensnackbar(`The Post ${remove[0].title} is removed Successfully!!!`)
  }

  getEditPost(post:ICard){
     this.editObj=post
  }

  onUpdatef(update:ICard){
    let get_index=this.PostArr.findIndex(t=>t.id===update.id)
    this.PostArr[get_index]=update
  }


}
