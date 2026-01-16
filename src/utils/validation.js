export const validate = (email,password,users,onSetCurrentUser) => {
        const foundUser = users.find(
            u=>u.email === email && u.password === password
        )
        if(!foundUser){
            return "Невірний email чи пароль";
        }
        onSetCurrentUser(foundUser);
        return null;
    }

export const validateRegister = (email,password,name,lastName,patronymic,users,onSetUsers,onSetCurrentUser)=>{
    const foundUser = users.find(
        u=>u.email === email
    )
    const namePattern = /^[A-Za-zА-Яа-яІіЇїЄєҐґ]+$/;
    if(foundUser)return "Користувач з такою ел. поштою вже існує";
    if(!namePattern.test(name))return "Ім'я тільки з букв!"
    if(!namePattern.test(lastName))return "Прізвище тільки з букв!"
    if(!namePattern.test(patronymic))return "По батькові тільки з букв!"
    if(password.length < 4) return "Мінімільна довжина паролю - 4 символи"
    const newUsers = {
        id:crypto.randomUUID(),
        email:email,
        password:password,
        name:name,
        lastName:lastName,
        patronymic:patronymic,
        isAdmin:false
    }
    onSetCurrentUser(newUsers);
    onSetUsers([...users,newUsers]);
}