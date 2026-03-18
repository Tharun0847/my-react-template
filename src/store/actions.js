import { INC, DEC, ADDTODO, DELETETODO } from './constants';

export function incAction() {
    return {type: INC}
}
export function decAction() {
    return {type: DEC}
}
export function addtodoAction(ntd) {
    return {type: ADDTODO, payload: ntd}
}
export function deltodoAction(i) {
    return {type: DELETETODO, payload: i}
}