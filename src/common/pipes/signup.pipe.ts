import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { signUpDTO } from "src/auth/auth.dto";


@Injectable()
export class signupValidation implements PipeTransform{
transform(value: signUpDTO, metadata: ArgumentMetadata) {
    if(metadata.type=="body")
    if(value.password!=value.confirmPassword){
        throw new BadRequestException("passwrod and confirm are not matched")
    }
    return value
}
}