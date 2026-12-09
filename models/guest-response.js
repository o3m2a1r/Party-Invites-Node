function guestResponse(){
  return {
    name : arguments[0],
    email : arguments[1],
    phone : arguments[2],
    willAttend : arguments[3]
  }
}
exports.getResponse = guestResponse;