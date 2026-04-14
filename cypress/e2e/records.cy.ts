function waitForRecords() {
  cy.get('[data-cy="results-count"]', { timeout: 10000 }).should('contain', '5 resultado(s)')
}

function fillRecordForm(values: {
  name: string
  email: string
  phone: string
  company: string
  status?: 'Ativo' | 'Inativo'
}) {
  cy.get('[data-cy="record-name-input"]').clear().type(values.name)
  cy.get('[data-cy="record-email-input"]').clear().type(values.email)
  cy.get('[data-cy="record-phone-input"]').clear().type(values.phone)
  cy.get('[data-cy="record-company-input"]').clear().type(values.company)

  if (values.status) {
    cy.get('[data-cy="record-status-trigger"]').click()
    cy.get(`[data-cy="record-status-option-${values.status.toLowerCase()}"]`).click()
  }
}

describe('Painel de registros', () => {
  beforeEach(() => {
    cy.viewport(1280, 900)
    cy.visit('/')
    waitForRecords()
  })

  it('filtra os registros por busca e status', () => {
    cy.get('[data-cy="search-input"]').type('Bianca')
    cy.get('[data-cy="results-count"]').should('contain', '1 resultado(s)')
    cy.contains('Bianca Sales').should('be.visible')
    cy.contains('Marina Costa').should('not.exist')

    cy.get('[data-cy="search-input"]').clear()
    cy.get('[data-cy="status-filter-trigger"]').click()
    cy.get('[data-cy="status-filter-option-inativo"]').click()

    cy.get('[data-cy="results-count"]').should('contain', '2 resultado(s)')
    cy.contains('Bianca Sales').should('be.visible')
    cy.contains('Camila Torres').should('be.visible')
    cy.contains('Lucas Andrade').should('not.exist')
  })

  it('valida os campos obrigatorios antes de salvar', () => {
    cy.get('[data-cy="open-new-record-modal"]').click()
    cy.get('[data-cy="record-form-modal"]').should('be.visible')
    cy.get('[data-cy="submit-record-button"]').click()

    cy.contains('Informe um nome com pelo menos 3 caracteres.').should('be.visible')
    cy.contains('Informe um e-mail valido.').should('be.visible')
    cy.contains('Use o formato (00) 00000-0000.').should('be.visible')
    cy.contains('Informe a empresa ou area responsavel.').should('be.visible')
  })

  it('cria um novo registro com sucesso', () => {
    cy.get('[data-cy="open-new-record-modal"]').click()

    fillRecordForm({
      name: 'Teste Cypress Novo',
      email: 'cypress.novo@teste.com',
      phone: '11999998888',
      company: 'QA Labs',
      status: 'Inativo',
    })

    cy.get('[data-cy="record-phone-input"]').should('have.value', '(11) 99999-8888')
    cy.get('[data-cy="submit-record-button"]').click()

    cy.get('[data-cy="save-feedback"]', { timeout: 10000 }).should(
      'contain',
      'Novo registro criado com sucesso.',
    )
    cy.get('[data-cy="results-count"]').should('contain', '6 resultado(s)')
    cy.contains('Teste Cypress Novo').should('be.visible')
    cy.contains('QA Labs').should('be.visible')
  })

  it('edita um registro existente com sucesso', () => {
    cy.get('[data-cy="edit-record-rec-1"]').filter(':visible').click()
    cy.get('[data-cy="record-form-modal"]').should('be.visible')

    fillRecordForm({
      name: 'Marina Costa',
      email: 'marina@lumina.com',
      phone: '11998764321',
      company: 'Lumina Studio QA',
      status: 'Inativo',
    })

    cy.get('[data-cy="submit-record-button"]').click()

    cy.get('[data-cy="save-feedback"]', { timeout: 10000 }).should(
      'contain',
      'Registro atualizado com sucesso.',
    )
    cy.contains('Lumina Studio QA').should('be.visible')
    cy.get('[data-cy="status-filter-trigger"]').click()
    cy.get('[data-cy="status-filter-option-inativo"]').click()
    cy.contains('Marina Costa').should('be.visible')
  })
})
