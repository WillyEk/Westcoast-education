const addToStorage = (item, key) => {
    const items = getFromStorage(key);
    items.push(item);
    localStorage.setItem(key, JSON.stringify(items));
};

const getFromStorage = (key) => {
    let items;
    if (!localStorage.getItem(key)) {
        items = [];
    } else {
        items = JSON.parse(localStorage.getItem(key));
    }
    return items;
};