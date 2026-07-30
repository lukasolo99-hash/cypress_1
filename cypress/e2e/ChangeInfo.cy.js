describe('template spec', () => {
  it.only('passes', () => {
    cy.visit('https://automationteststore.com/')
  cy.login("luka1234", "12345678")
    cy.get('.side_account_list > :nth-child(3) > a').click()
    cy.get('[name="firstname"]').should('have.value', 'name')
    cy.get('[name="lastname"]').should('have.value', 'lastname')
    cy.get(':nth-child(4) > .input-group > [name="email"]').should('have.value', 'usertest123@gmail.com')
    cy.get('[name="telephone"]').should('have.value', '000000')
    cy.get('[name="fax"]').should('have.value', '1111')
    cy.get('.col-md-12 > .btn-orange').click()
    cy.contains('Success: Your account has been successfully updated.').should('be.visible')

  })
 it('changeInfo', () => {
    cy.visit('https://automationteststore.com/')
 cy.login("luka1234", "12345678")
 cy.get('.side_account_list > :nth-child(5) > a').click()
 cy.get('.col-md-12 > .btn-orange').click()
 cy.contains('Edit Address').should('be.visible')
 cy.get('[name="firstname"]').type("luka")
  cy.get('[name="lastname"]').type("solo")
  cy.get('[name="company"]').type("new company")
cy.get('[name="address_1"]').type("new address")
cy.get('[name="address_2"]').type("new address 2")
cy.get('[name="city"]').type("new city")
cy.get('[name="zone_id"]').select("Cardiff")
cy.get('[name="postcode"]').type("8888")
cy.get('[name="country_id"]').select("United Kingdom")
cy.get('[for="AddressFrm_default0"]').click()
cy.get('.col-md-12 > .btn-orange').click()
cy.contains('Your address has been successfully inserted').should('be.visible')


  })

  it('changepassword', () => {
  cy.visit('https://automationteststore.com/')
  cy.login("luka1234", "12345678")
cy.contains('My Account').should('be.visible')
cy.get('.side_account_list > :nth-child(4) > a').click()
cy.contains(' Change Password').should('be.visible')
cy.get('[name="current_password"]').type("12345678")
cy.get('[name="password"]').type("87654321")
cy.get('[name="confirm"]').type("87654321")
cy.get('.col-md-12 > .btn-orange').click()
cy.contains('Success: Your password has been successfully updated.').should('be.visible')

})

})

