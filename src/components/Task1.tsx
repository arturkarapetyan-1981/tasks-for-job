import { Component, PureComponent, memo } from 'react';

type IUser = {
    name: string
    age: number
}

type IProps = {
    user: IUser
}

export const FirstComponent = memo(
    ({ name, age }: IUser) => (
        <div>
            my name is {name}, my age is {age}
        </div>
    ),
    (prev, next) =>
        prev.name === next.name &&
        prev.age === next.age
);


export const SecondComponent = memo(
    ({ user: { name, age } }: IProps) => (
        <div>
            my name is {name}, my age is {age}
        </div>
    ),
    (prev, next) =>
        prev.user.name === next.user.name &&
        prev.user.age === next.user.age
);


export class ThirdComponent extends PureComponent<IUser> {
    render() {
        return (
            <div>
                my name is {this.props.name}, my age is {this.props.age}
            </div>
        )
    }
}


export class FourthComponent extends Component<IProps> {
    shouldComponentUpdate(nextProps: IProps) {
        return (
            this.props.user.name !== nextProps.user.name ||
            this.props.user.age !== nextProps.user.age
        );
    }

    render() {
        return (
            <div>
                my name is {this.props.user.name}, my age is {this.props.user.age}
            </div>
        )
    }
}
