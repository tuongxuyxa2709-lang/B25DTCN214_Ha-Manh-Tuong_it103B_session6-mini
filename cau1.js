let studentsList ="Quý Nam Lan Hùng Hoa";
let arr=studenList.split(" ");
arr.revers();//có làm thay đổi mảng.

for(let i=0;i<arr.length;i++){
    if(arr[i]=="Lan"){
        console.log("tên Lan tồn tại trong mảng");
    }else{
        console.log("tên Lan ko tồn tại");
    }
}

for(let i=0;i<arr.length;i++){
    if(arr[i]=="Nam"){
        console.log("vị trí của Nam là ",i);
    }
}

