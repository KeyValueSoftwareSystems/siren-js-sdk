import { SirenErrorTypes } from "./constants/generic";
class SirenError extends Error {
  code: string;
  errorObject: { Type: string; Code: string; Message: string };

  constructor(
    type: keyof typeof SirenErrorTypes,
    message: string,
    code: string
  ) {
    super(message);

    this.name = SirenErrorTypes[type];
    this.code = code;
    this.errorObject = {
      Type: this.name,
      Code: this.code,
      Message: this.message,
    };

    console.error(this.errorObject);

    this.getError = this.getError.bind(this);
  }

  getError = () => {
    return this.errorObject;
  };
}

export default SirenError;
