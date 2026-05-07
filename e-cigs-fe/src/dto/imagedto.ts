export class ImageDTO{

  id: number;

  name: string;

  type: string;

  picbyte:Blob;


  constructor(id:number,name:string,type:string,picbyte:Blob){
    this.id=id;
    this.name=name;
    this.type=type;
    this.picbyte=picbyte;
  }


  }
