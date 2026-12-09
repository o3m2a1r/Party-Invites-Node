function parseBool(str)
{
  if(str == 'true'){
    return true;
  }
  else if(str == 'false'){
    return false;
  } else {
    return undefined;
  }
}
function guestResponse(){
  return {
    name : arguments[0],
    email : arguments[1],
    phone : arguments[2],
    willAttend : parseBool(arguments[3])
  }
}
exports.getResponse = guestResponse;