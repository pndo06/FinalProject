# Initial prototype write-up

<section aria-labelledby="prototype-heading">
                <h2 id="prototype-heading">Initial prototype write-up</h2>
                <h3 id="progress-heading">What have we done so far?</h3>
                <p>We built a D3 line chart with three emissions scenarios and a year slider. It includes the original global series and 774 sourced temperature records near three cities. A separate bar chart compares reported PM2.5 averages for 2023. Location controls, scenario buttons, and tooltips update the displayed values.</p>
            </section>
            <section aria-labelledby="challenges-heading">
                <h3 id="challenges-heading">What will be most challenging to design, and why?</h3>
                <p>The main design challenge is comparing locations without mixing different measurements. PM2.5 describes particle pollution, while the temperature data describes climate projections. The projections represent nearby grid cells rather than neighborhoods. Clear units, reference periods, and source notes are needed to explain these differences.</p>
            </section>
