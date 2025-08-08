import React from 'react'
import PageHeader from '../../common/PageHeader'
import SharedSlider from '../../common/SharedSlider'

function Team() {
  return (
    <main className="mt-5 relative">
      {/* Page Header */}
      <PageHeader title="Team" path="/team" />

      {/* Team Section */}
      <section className="my-10">
        <div className="container text-center mb-5">
          <h2 className="font-semibold text-[30px] mb-[10px]">Creative Team</h2>
         <p>Follow our team</p>
        </div>
        <SharedSlider />
      </section>
    </main>
  )
}

export default Team