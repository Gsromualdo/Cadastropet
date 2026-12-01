import { Directive, inject } from "@angular/core";
import { AbstractControl, AsyncValidator, NG_ASYNC_VALIDATORS, ValidationErrors } from "@angular/forms";
import { map, Observable } from "rxjs";
import { SheltersApi } from "../../core/services/shelters-api";

@Directive({
    selector: '[appShelterNameValidator]',
    providers: [
        {
            //falando pro angular registrar a diretiva como sendo um validador assincrono em memoria
            provide: NG_ASYNC_VALIDATORS,
            useExisting: ShelterNameValidatorDirectives,
            multi: true
        },
    ],
})


export class ShelterNameValidatorDirectives implements AsyncValidator {

    private readonly _shelterApi = inject(SheltersApi);
    validate(control: AbstractControl): Observable<ValidationErrors | null> {
        const controlValue = control.value?.toLowerCase().trim();
        return this._shelterApi.getAcceptedShelters().pipe(
            map((sheltersList) =>{
                const exists = sheltersList.some((s) => s.toLowerCase() === controlValue);
                return exists ? {shelterAlreadyExists: true} : null; 
            })
        )
    }
}