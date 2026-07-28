describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://automationexercise.com')
  cy.contains('Home').should('be.visible')
  
  //1. Launch browser
//2. Navigate to url 'http://automationexercise.com'

//3. Verify that home page is visible successfully
//4. Click on 'Signup / Login' button
cy.get('.shop-menu > .nav > :nth-child(4) > a').click()
//5. Verify 'Login to your account' is visible
cy.contains("Login to your account").should('be.visible')
//6. Enter incorrect email address and password
cy.get('[data-qa="login-email"]').type("incorrect@gmail.com")
cy.get('[data-qa="login-password"]').type("incorrect")
//7. Click 'login' button
cy.get('[data-qa="login-button"]').click()
//8. Verify error 'Your email or password is incorrect!' is visible
cy.contains('Your email or password is incorrect!').should('be.visible')
  
  
  
  
  
  })
})
