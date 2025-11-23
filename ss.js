const input = document.getElementById("input");

function reversz(str) {
  return str.split("").reverse().join("");
}

function chng() {
  const value = input.value;
  const revers = reversz(value);

  if (value===revers) {
    
alert("palindome")    
  }

  else{

    alert("not palindome")
    
  }
}
