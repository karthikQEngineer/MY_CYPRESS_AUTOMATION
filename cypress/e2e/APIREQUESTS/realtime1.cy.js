describe("testing Authentication and token handling",()=>
{
    it.skip("checking Authentication and token handling",()=>
    {
        cy.request({
            method:'POST',
            url:'/get/details',
            body:
            {
                'name':'karthik',
                'email':'shetty@gmail.com'
            }
        }).then ((Response)=>
        {
            expect(Response.status).to.eq(200)
            expect(Response.body).to.have.property("accessToken")

            const karthik_token = Response.body.accessToken

            cy.request({
                method:'GET',
                url:'/get/details',
                headers:
                {
                    'authorization':'Bearer '+ karthik_token
                }
            }).then ((GetResponse)=>
            {
                expect(GetResponse.status).to.eq(200)
                expect(GetResponse.body).to.have.property("accessToken")
                expect(GetResponse.body.accessToken).to.eq(karthik_token)
            })
        })
    })
})