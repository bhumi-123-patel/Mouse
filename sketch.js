class Animal {
  //special function that takes incoming parameters
constructor(br="human", name="nobody",lang= "silence"){
 //personal properties
this.breed= br;
this.name= name;
this.language= lang;
}
  //personal function 
  talk(){
print(this.language);
  }
  expressYourself(){
    //string concetention example
print("Hello , I'm " + this.breed+ " . My name is " + this.name+ " .I say " + this.language)
  }}
function setup (){
   //create Black Cat
   let whiteMouse = new Animal("mouse","Steward", "chuchu")
    
  // let them talk  
whiteMouse.talk();
whiteMouse.expressYourself();
 }
