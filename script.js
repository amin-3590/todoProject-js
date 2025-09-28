const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const inputInvalid = document.getElementById('input-invalid');
const itemList = document.getElementById('item-list');
const clearBtn = document.getElementById('items-clear');
const itemFilter = document.getElementById('filter');
const formBtn = itemForm.querySelector('button');
let isEditMode = false;


function displayItems(){
    const itemFromStorage = getItemsFromStorage();

    itemFromStorage.forEach(item => addItemToDOM(item))
    checkUI()
}


function getItemsFromStorage(){
    let itemFromStorage;

    if (localStorage.getItem("items") === null) {
        itemFromStorage = []
    } else{
        itemFromStorage = JSON.parse(localStorage.getItem("items"))
    }

    return itemFromStorage;
}


function addItem(e) {
    e.preventDefault();
    const newItem = itemInput.value
    
    if (newItem == "") {
        inputInvalid.innerText = "please add an item";
        return;
    } else {
        inputInvalid.innerText = "";
    }

    if (isEditMode){
        const itemToEdit = itemList.querySelector('.edit-mode')
        removeItemFromStorage(itemToEdit.textContent)

        itemToEdit.remove()
        formBtn.innerHTML = '<i class="bi bi-plus"></i> Add Item'
        formBtn.classList.replace('btn-primary','btn-dark')

        isEditMode = false
    } else{
        if (checkIfItemExists(newItem)){
            inputInvalid.innerText = "That Item Already Exists!";
            return;

        } else{
            inputInvalid.innerText = "";
        }
    }

    addItemToDOM(newItem)

    addItemToStorage(newItem)
    
    itemInput.value = ""
    checkUI()
}


function checkIfItemExists(item){
    const itemFromStorage = getItemsFromStorage();
    return itemFromStorage.includes(item)
}


const addItemToDOM = (item) => {
    const li = document.createElement('li');
    li.className = "list-item"
    li.textContent = item;
    
    const icon = craeteIcon('bi bi-x fs-5 text-danger')

    li.appendChild(icon);

    itemList.appendChild(li);
}


function addItemToStorage(item){
    const itemFromStorage = getItemsFromStorage();

    itemFromStorage.push(item)
    localStorage.setItem('items',JSON.stringify(itemFromStorage))

}


const craeteIcon = (clesses) =>{
    const icon = document.createElement('i');
    icon.className = clesses
    return icon;
}



function onClickItem(e) {
    isEditMode = true;
    if (e.target.classList.contains('bi-x')){
        e.target.parentElement.remove();
        removeItemFromStorage(e.target.parentElement.textContent)
        checkUI()
    } else{
        itemList.querySelectorAll('li').forEach(item => item.classList.remove('edit-mode'))
        e.target.classList.add('edit-mode')
        itemInput.value = e.target.textContent
        formBtn.innerHTML = '<i class="bi bi-pencil-fill"></i> Update Item'
        formBtn.classList.replace('btn-dark', 'btn-primary')

    }
    
}


function clearItems(){
    itemList.innerHTML = ""
    localStorage.removeItem('items')
    checkUI()
}


function removeItemFromStorage(item){
    let itemFromStorage = getItemsFromStorage();

    itemFromStorage = itemFromStorage.filter((i) => i !== item)

    localStorage.setItem('items', JSON.stringify(itemFromStorage))
}


function checkUI(){
    const items = itemList.querySelectorAll('li');

    if (items.length === 0) {
        clearBtn.style.display = 'none'
        itemFilter.style.display = 'none'
    } else {
        clearBtn.style.display = 'block'
        itemFilter.style.display = 'block'
    }
}


function filterItems(e){
    const items = itemList.querySelectorAll('li');
    const text = e.target.value.toLowerCase() ;
    
    
    items.forEach((item) => {
        const itemName = item.firstChild.textContent.toLowerCase()
        if (itemName.indexOf(text) !== -1){
            item.style.display = 'flex'
        }else {
            item.style.display = 'none'
        }
    })
}


// Event Listener
itemForm.addEventListener('submit',addItem)
itemList.addEventListener('click',onClickItem)
clearBtn.addEventListener('click',clearItems)
itemFilter.addEventListener('input',filterItems)
document.addEventListener('DOMContentLoaded',displayItems)

checkUI()