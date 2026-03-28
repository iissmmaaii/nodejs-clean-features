export class AuthResponseDto {
  constructor({ token, user }) {
    this.token = token;
    this.user = user;
  }
}
