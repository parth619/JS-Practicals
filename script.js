
setTimeout(() => {
  fetch('data.json')
  .then(res => res.json())
  .then(data => {
    data.forEach(s => {
      if(s.marks >= 90) s.grade = 'A'
      else if(s.marks >= 75) s.grade = 'B'
      else s.grade = 'C'
    })

    let table = document.getElementById('fetchTable')
    table.innerHTML = "<tr><th>ID</th><th>Name</th><th>Marks</th><th>Grade</th></tr>"
    data.forEach(stu => {
      let rowClass = stu.marks > 90 ? 'class="highlight"' : ''
      table.innerHTML += `<tr ${rowClass}>
      <td>${stu.id}</td>
      <td>${stu.name}</td>
      <td>${stu.marks}</td>
      <td>${stu.grade}</td>
      </tr>`
    })
  })
  .catch(err => console.log('error:', err))
},2000)

$.getJSON('data.json',function(data){
  data.forEach(s=>{
    if(s.marks >= 90) s.grade='A'
    else if(s.marks >= 75) s.grade='B'
    else s.grade='C'
  })

  let table = $('#jqueryTable')
  table.append("<tr><th>ID</th><th>Name</th><th>Marks</th><th>Grade</th></tr>")
  $.each(data,function(i,stu){
    let c = stu.marks > 90 ? 'highlight' : ''
    table.append(`<tr class="${c}">
    <td>${stu.id}</td>
    <td>${stu.name}</td>
    <td>${stu.marks}</td>
    <td>${stu.grade}</td>
    </tr>`)
  })
}).fail(function(){
  console.log("error loading json")
})

