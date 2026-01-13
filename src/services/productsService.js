// src/services/productsService.js
const KEY = "mini_inventory_products";

function _readStorage(){
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}
function _writeStorage(items){
  localStorage.setItem(KEY, JSON.stringify(items));
}

export async function getProducts(){
  // simuler délai si besoin
  return new Promise(resolve => {
    setTimeout(() => resolve(_readStorage()), 200);
  });
}

export async function createProduct(product){
  return new Promise(resolve => {
    setTimeout(() => {
      const items = _readStorage();
      const newItem = { ...product, id: Date.now().toString() };
      items.push(newItem);
      _writeStorage(items);
      resolve(newItem);
    }, 200);
  });
}

export async function updateProduct(id, product){
  return new Promise(resolve => {
    setTimeout(() => {
      const items = _readStorage().map(i => i.id === id ? { ...i, ...product } : i);
      _writeStorage(items);
      resolve(items.find(i => i.id === id));
    }, 200);
  });
}

export async function deleteProduct(id){
  return new Promise(resolve => {
    setTimeout(() => {
      const items = _readStorage().filter(i => i.id !== id);
      _writeStorage(items);
      resolve(true);
    }, 200);
  });
}

export async function getProductById(id){
  return new Promise(resolve => {
    setTimeout(() => {
      const item = _readStorage().find(i => i.id === id);
      resolve(item || null);
    }, 200);
  });
}
