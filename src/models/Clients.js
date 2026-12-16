function Clients() {
  let uid = '';
  let CNPJ = '';
  let cashless;
  let createdAt;
  let devices = 0;
  let expireAt;
  let name = '';
  let status;
  let email;
  let uidUser = '';
  let logoFixed;
  let logoWebstore;
  let logoWebstoreUrl;
  let uf = '';
  let city = '';
  let phone = '';
  let taxes;
  let corporateName = '';
  let eCommerce;
  let onlyECommerce = false; 
  let hasECommerce = false;
  // "Mostrar função PDV" (Ricardo, 2026-12-15): libera no painel Cadastros > Operador PDV
  // e Cadastros > Ingressos. Ausente = não mostra.
  let showPDV = false;

  function fromJson(json) {
    this.uid = json['uid'];
    this.CNPJ = json['CNPJ'];
    this.cashless = json['cashless'];
    this.createdAt = json['createdAt'];
    this.devices = json['devices'];
    this.expireAt = json['expireAt'];
    this.name = json['name'];
    this.status = json['status'];
    this.email = json['email'];
    this.uidUser = json['uidUser'];
    this.logoFixed = json['logoFixed'];
    this.logoWebstore = json['logoWebstore'];
    this.logoWebstoreUrl = json['logoWebstoreUrl'];
    this.uf = json['uf'] ?? this.uf;
    this.city = json['city'] ?? this.city;
    this.phone = json['phone'] ?? this.phone;
    this.taxes = json['taxes'];
    this.eCommerce = json['eCommerce'];
    this.onlyECommerce = json['onlyECommerce'] ?? this.onlyECommerce;
    this.hasECommerce = json['hasECommerce'] ?? this.hasECommerce;
    this.showPDV = Boolean(json['showPDV']);
    this.corporateName = json['corporateName'] ?? '';
    return this;
  }
  function toJson() {
    return {
      uid: this.uid,
      CNPJ: this.CNPJ,
      cashless: this.cashless,
      createdAt: this.createdAt,
      devices: this.devices,
      expireAt: this.expireAt,
      name: this.name,
      status: this.status,
      email: this.email,
      uidUser: this.uidUser,
      logoFixed: this.logoFixed,
      logoWebstore: this.logoWebstore,
      logoWebstoreUrl: this.logoWebstoreUrl,
      uf: this.uf,
      city: this.city,
      phone: this.phone,
      taxes: this.taxes,
      eCommerce: this.eCommerce,
      onlyECommerce: this.onlyECommerce,
      hasECommerce: this.hasECommerce,
      showPDV: this.showPDV,
      corporateName: this.corporateName
    };
  }
  return { uid, CNPJ, cashless, createdAt, devices, expireAt, name, status, email, uidUser, uf, city, phone, taxes, eCommerce, onlyECommerce, hasECommerce, showPDV, logoFixed, logoWebstore, logoWebstoreUrl, corporateName, fromJson, toJson };
}
export default Clients;
