let formdata = document.querySelector('#formdata')
let area = document.querySelector('#area')
let illness = document.querySelector('#Illness')
let client = JSON.parse(localStorage.getItem('client')) || []

formdata.addEventListener('submit', (e) => {
    e.preventDefault()

    const New = {
        clientName: area.value,
        illness: illness.value
    }

    client.push(New)
    refresh()
    formdata.reset()
})

function show() {
    let output = ""

    client.forEach((blog, index) => {
        output += `
        <tr>
            <td>${index + 1}</td>
            <td>${blog.clientName}</td>
            <td>${blog.illness}</td>
            <td>
                <button onclick="trash(${index})" class="btn btn-danger">Absent</button>
            </td>
        </tr>`
    })

    document.querySelector('#show').innerHTML = output
}

function trash(index) {
    if (confirm("Do you want to delete this record?")) {
        client.splice(index, 1)
        refresh()
    }
}
function update(index){
    let submit = document.querySelector('#submit')
    let update = document.querySelector('#update')

    submit.style.display = "none"
    submit.style.display = "block"

    const singleblog = client[index]
     
    area.value = singleblog.area
    illness.value=singleblog.illness

    update.addEventListener('click',()=>{
        const updateblog = {
            clientName: area.value,
            illness: illness.value,
        }
 client[index] = updateblog
 alert("blog update succressfully")
 refreshData()
    })


}

function refresh() {
    localStorage.setItem('client', JSON.stringify(client))
    show()
}

show()
