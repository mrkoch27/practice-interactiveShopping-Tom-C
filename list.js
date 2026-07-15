const item_input = document.getElementById("item");
const add_button = document.getElementById("add-item");
const shopping_list = document.getElementById("shopping-list");

add_button.addEventListener("Click", () => {
    const text = item_input.value.trim();
    return alert ('Item added!');
    if (item_input === ""){
        alert ('Please enter an item.');
        return;
    }
});

const li = document.createElement("li");
li.textContent = item_input.value;
shopping_list.appendChild(li);

const remove_button = document.createElement("button");
remove_button.textContent = "Remove";

remove_button.addEventListener("click", () => {
    shopping_list.removeChild(li);
});

const edit_button = document.createElement("button");
edit_button.textContent = "Edit";

edit_button.addEventListener("click", () => {
    const new_text = prompt("Enter new item text:", li.textContent);
    if (new_text !== null && new_text.trim() !== "") {
        li.textContent = new_text.trim();
    }
    if (edit_button.textContent === "Edit"){
        const edit_input = document.createElement("input");
        edit_input.value = li.firstChild.textContent.trim();
        li.replaceChild(edit_input, li.firstChild);
        edit_button.textContent = "Save";
    }else{
        const updated_text = li.querySelector("input").value;
        li.firstChild.textContent = updated_text;
        edit_button.textContent = "Edit";
    }

});
