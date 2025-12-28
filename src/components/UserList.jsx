import React from "react";
import UserCard from "./UserCard";
import m from "../images/m.jpg";
import w from "../images/w.jpg";

class UserList extends React.Component {
    state = {
        users: [
            { id: 1, name: "Daniel", age: 19, avatar: m },
            { id: 2, name: "Kate", age: 20, avatar: w },
        ],
        name: "",
        age: "",
        avatar: m,
    };

    addUser = () => {
        const newUser = {
            id: Date.now(),
            name: this.state.name,
            age: this.state.age,
            avatar: this.state.avatar,
    };

    this.setState({
            users: [...this.state.users, newUser],
            name: "",
            age: "",
        });
    };


    render(){
        return(
            <main className="container">
                <section className="users">
                    {this.state.users.map((user) => (
                        <UserCard
                            key={user.id}
                            name={user.name}
                            age={user.age}
                            avatar={user.avatar}
                        />
                    ))}
                </section>
                <section className="form">
                    <h2>Add user</h2>

                    <label>
                        Name:
                        <input
                            type="text"
                            value={this.state.name}
                            onChange={(e) => this.setState({ name: e.target.value })}
                        />
                    </label>

                    <label>
                        Age:
                        <input
                            type="number"
                            value={this.state.age}
                            onChange={(e) => this.setState({ age: e.target.value })}
                        />
                    </label>

                    <div className="avatars">
                        <span><b>Select gender:</b></span>
                         <label>
                            <input
                                type="radio"
                                name="avatar"
                                checked={this.state.avatar === w}
                                onChange={() => this.setState({ avatar: w })}
                            />
                            Female
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="avatar"
                                checked={this.state.avatar === m}
                                onChange={() => this.setState({ avatar: m })}
                            />
                            Male
                        </label>
                    </div>

                    <button onClick={this.addUser}>Add</button>
                </section>


            </main>
        )
    }
}

export default UserList;

// UserList - классовый компонент, который хранит state с массивом пользователей.
// Каждый пользователь объект (id, name, age, avatar}. Рендерит массив UserCard с помощью props.
// Добавляет форму для добавления нового пользователя (имя, возраст, выбор аватара).
// При добавлении нового пользователя обновляет state и перендерит, список.
