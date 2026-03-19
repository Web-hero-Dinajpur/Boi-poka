const getStoredBook = () => {
    const storeBookStr = localStorage.getItem("readList");
    if (storeBookStr) {
        const storedBookData = JSON.parse(storeBookStr);
        return storedBookData
    }
    else {
        return [];
    }
}
const addToStoredDb = (id) => {
    const storedBookData = getStoredBook();

    if (storedBookData.includes(id)) {
        alert('bhai ei id already exist')
    }
    else {
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("readList", data)
    }

}
export { addToStoredDb, getStoredBook }