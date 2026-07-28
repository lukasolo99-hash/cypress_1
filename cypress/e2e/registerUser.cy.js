describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.automationexercise.com/login')
    cy.contains("New User Signup!").should('be.visible')
    cy.get('[data-qa="signup-name"]').type("luka")
    cy.get('[data-qa="signup-email"]').type("luka24810@gmail.com")
    cy.get('[data-qa="signup-button"]').click()
cy.contains('Enter Account Information').should('be.visible')
cy.get("#id_gender1").click()
cy.get('[data-qa="name"]').type("luka")
cy.get('[data-qa="password"]').type('1234')
cy.get('[data-qa="days"]').select("18")
cy.get("[data-qa='months']").select("September")
cy.get("[data-qa='years']").select("1999")
cy.contains('Sign up for our newsletter!').click()
cy.contains('Receive special offers from our partners!').click()
cy.get('[data-qa="first_name"]').type('luka')
cy.get('[data-qa="last_name"]').type('solo')
cy.get('[data-qa="company"]').type('nba')
cy.get('[data-qa="address"]').type('123 street')
cy.get('[data-qa="address2"]').type('456 street')
cy.get('[data-qa="country"]').select("Canada")
cy.get('[data-qa="state"]').type('georgia')
cy.get('[data-qa="city"]').type('tbilisi')
cy.get('[data-qa="zipcode"]').type('12345')
cy.get('[data-qa="mobile_number"]').type('1234567890')
cy.get('[data-qa="create-account"]').click()
cy.contains('Account Created!').should('be.visible')
cy.get('[data-qa="continue-button"]').click()
cy.get('.shop-menu > .nav > :nth-child(5) > a').click()
cy.contains('Account Deleted!').should('be.visible')
cy.get('[data-qa="continue-button"]').click()
//1. Launch browser
//2. Navigate to url 'http://automationexercise.com'
//3. Verify that home page is visible successfully
//4. Click on 'Signup / Login' button
//5. Verify 'New User Signup!' is visible
//6. Enter name and email address
//7. Click 'Signup' button
//8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
//9. Fill details: Title, Name, Email, Password, Date of birth
//10. Select checkbox 'Sign up for our newsletter!'
//11. Select checkbox 'Receive special offers from our partners!'
//12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
//13. Click 'Create Account button'
//14. Verify that 'ACCOUNT CREATED!' is visible
//15. Click 'Continue' button
//16. Verify that 'Logged in as username' is visible
//17. Click 'Delete Account' button
//18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
  
  
  
  
  
  
  
  
  
  
  
  })
})