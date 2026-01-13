const USERS_KEY = "mini_inventory_users";

function _readUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); }
function _writeUsers(users){ localStorage.setItem(USERS_KEY, JSON.stringify(users)); }

export async function getUsers(){ return _readUsers(); }

export async function registerUser({ name, email, password }){
  const users = _readUsers();
  if(users.find(u => u.email === email)) throw new Error("Email déjà utilisé");
  const newUser = { id: Date.now().toString(), name, email, password };
  users.push(newUser);
  _writeUsers(users);
  // auto-login
  localStorage.setItem("mini_inventory_user", JSON.stringify({ id: newUser.id, name: newUser.name, email: newUser.email }));
  return newUser;
}

export async function loginUser({ email, password }){
  const users = _readUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if(!user) throw new Error("Identifiants invalides");
  localStorage.setItem("mini_inventory_user", JSON.stringify({ id: user.id, name: user.name, email: user.email }));
  return user;
}
