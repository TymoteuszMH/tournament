export interface Partner{
  id: string,
  name: string,
  logo:{
    light: string,
    dark: string|null
  }
  photoSize: {
    width: number,
    height: number
  }
  show: boolean
  order: number
}

interface PartnerFormResult{
  name: string,
  width: number,
  height: number
  show: boolean,
  defaultLogo?: File,
  darkLogo?: File,
}

export interface AddPartnerFormResult extends PartnerFormResult{
  defaultLogo: File,
}

export interface EditPartnerFormResult extends PartnerFormResult{}

export interface PartnersState{
    loading: boolean,
    partners: Partner[]
}
