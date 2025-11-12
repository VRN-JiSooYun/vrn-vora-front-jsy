import { mande } from 'mande'

class SuperposeClient {
  readonly base = mande('/vora/api/superpose')

  // const formdata = new FormData();
  // formdata.append("reference", fileInput.files[0], "6lub.pdb");
  // formdata.append("mobiles", fileInput.files[0], "3gop.cif");
  // formdata.append("mobiles", fileInput.files[0], "9HBO.cif");
  // formdata.append("request", "{\"method\":\"align\",\"return_format\":\"cif\",\"reference_uuid\":\"0000\",\"mobile_uuids\":[\"0001\",\"0002\"]}");

  // const requestOptions = {
  //   method: "POST",
  //   body: formdata,
  //   redirect: "follow"
  // };

  // fetch("172.16.1.203:8100/alignto", requestOptions)
  //   .then((response) => response.text())
  //   .then((result) => console.log(result))
  //   .catch((error) => console.error(error));

  async alignTo(reference: File, mobiles: File[]) {
    const request = {
      method: 'align',
      return_format: 'cif',
      reference_uuid: '0000',
      mobile_uuids: mobiles.map((_, index) =>
        String(index + 1).padStart(4, '0'),
      ),
    }

    const formData = new FormData()
    formData.append('reference', reference, '6lub.pdb')
    mobiles.forEach((file, index) =>
      formData.append('mobiles', file, `mobile_${index}.cif`),
    )
    formData.append('request', JSON.stringify(request))

    type Response = unknown
    return await this.base.post<Response>('alignto', formData)
  }
}

const superposeClient = new SuperposeClient()
export { superposeClient }
