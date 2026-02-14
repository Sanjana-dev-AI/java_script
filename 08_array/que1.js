let student=[{name:"sanjna",
  marks:99,},
  {name:"neha",
    marks:88,
  },
];
let names=student.map((el)=>{
  return (el.marks / 10);
});
console.log(names);