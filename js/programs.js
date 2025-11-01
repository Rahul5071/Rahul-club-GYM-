// This file handles the functionality for displaying program details when 'Explore' is clicked

document.addEventListener('DOMContentLoaded', function() {
    // Program data
    const programData = {
        'yoga': {
            title: 'Yoga',
            description: 'Improve flexibility, build strength, and find your inner peace',
            fullDescription: 'Our yoga classes combine traditional practices with modern techniques to help you achieve physical and mental balance. Classes range from gentle flows to more challenging power yoga sessions.',
            benefits: [
                'Increased flexibility and joint mobility',
                'Improved strength and muscle tone',
                'Stress reduction and mental clarity',
                'Better posture and body awareness',
                'Enhanced breathing techniques'
            ],
            schedule: [
                { day: 'Monday', time: '7:00 AM - 8:00 AM', instructor: 'Priya Sharma' },
                { day: 'Wednesday', time: '6:00 PM - 7:00 PM', instructor: 'Rahul Verma' },
                { day: 'Friday', time: '8:00 AM - 9:00 AM', instructor: 'Priya Sharma' },
                { day: 'Saturday', time: '10:00 AM - 11:30 AM', instructor: 'Ananya Gupta' }
            ],
            image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        'strength': {
            title: 'Strength Training',
            description: 'Build muscle, increase metabolism, and improve overall fitness',
            fullDescription: 'Our strength training programs are designed to help you build lean muscle mass, increase your metabolic rate, and improve your overall physical performance. Whether you\'re a beginner or advanced, our trainers will guide you through proper techniques and progressive overload principles.',
            benefits: [
                'Increased muscle mass and strength',
                'Higher metabolic rate and fat burning',
                'Improved bone density',
                'Better functional movement in daily life',
                'Enhanced athletic performance'
            ],
            schedule: [
                { day: 'Monday', time: '6:00 PM - 7:30 PM', instructor: 'Amit Patel' },
                { day: 'Tuesday', time: '7:00 AM - 8:30 AM', instructor: 'Vikram Singh' },
                { day: 'Thursday', time: '6:00 PM - 7:30 PM', instructor: 'Amit Patel' },
                { day: 'Saturday', time: '9:00 AM - 10:30 AM', instructor: 'Vikram Singh' }
            ],
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        'cardio': {
            title: 'Cardio',
            description: 'Burn calories, improve heart health, and boost your energy',
            fullDescription: 'Our cardio programs are designed to improve your cardiovascular health, burn calories, and increase your stamina. From high-intensity interval training (HIIT) to steady-state cardio sessions, we offer a variety of options to keep your workouts engaging and effective.',
            benefits: [
                'Improved heart and lung health',
                'Increased calorie burning and weight management',
                'Enhanced endurance and stamina',
                'Reduced stress and improved mood',
                'Better sleep quality'
            ],
            schedule: [
                { day: 'Tuesday', time: '6:00 PM - 7:00 PM', instructor: 'Neha Kapoor' },
                { day: 'Wednesday', time: '7:00 AM - 8:00 AM', instructor: 'Raj Malhotra' },
                { day: 'Friday', time: '6:00 PM - 7:00 PM', instructor: 'Neha Kapoor' },
                { day: 'Sunday', time: '9:00 AM - 10:00 AM', instructor: 'Raj Malhotra' }
            ],
            image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        },
        'dance': {
            title: 'Dance Fitness',
            description: 'Have fun while getting fit with high-energy dance workouts',
            fullDescription: 'Our dance fitness classes combine fun choreography with effective workout routines to help you burn calories while enjoying yourself. From Bollywood and Bhangra to Zumba and Hip-Hop, we offer a variety of dance styles to keep you moving and grooving.',
            benefits: [
                'Fun way to burn calories and lose weight',
                'Improved coordination and rhythm',
                'Enhanced mood and reduced stress',
                'Increased cardiovascular fitness',
                'Social interaction and community building'
            ],
            schedule: [
                { day: 'Monday', time: '5:00 PM - 6:00 PM', instructor: 'Pooja Sharma' },
                { day: 'Wednesday', time: '5:00 PM - 6:00 PM', instructor: 'Arjun Kapoor' },
                { day: 'Friday', time: '5:00 PM - 6:00 PM', instructor: 'Pooja Sharma' },
                { day: 'Saturday', time: '11:00 AM - 12:00 PM', instructor: 'Arjun Kapoor' }
            ],
            image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80'
        }
    };

    // Get all explore buttons
    const exploreButtons = document.querySelectorAll('.program-card .btn-secondary');
    
    // Add click event to each explore button
    exploreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the program type from the parent card's id or data attribute
            const programCard = this.closest('.program-card');
            const programType = programCard.getAttribute('data-program-type');
            
            // Show program details in modal
            if (programData[programType]) {
                showProgramModal(programData[programType]);
            } else {
                console.error('Program type not found:', programType);
            }
        });
    });

    // Function to show program modal
    function showProgramModal(program) {
        // Create modal HTML
        const modalHTML = `
            <div class="modal" id="programModal">
                <div class="modal-content program-modal-content">
                    <span class="close-modal">&times;</span>
                    <div class="program-modal-header" style="background-image: url('${program.image}');">
                        <h2>${program.title}</h2>
                        <p>${program.description}</p>
                    </div>
                    <div class="program-modal-body">
                        <div class="program-description">
                            <h3>About this Program</h3>
                            <p>${program.fullDescription}</p>
                        </div>
                        <div class="program-benefits">
                            <h3>Benefits</h3>
                            <ul>
                                ${program.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="program-schedule">
                            <h3>Class Schedule</h3>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Day</th>
                                        <th>Time</th>
                                        <th>Instructor</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${program.schedule.map(session => `
                                        <tr>
                                            <td>${session.day}</td>
                                            <td>${session.time}</td>
                                            <td>${session.instructor}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                        <div class="program-cta">
                            <a href="#" class="btn btn-primary book-class">Book a Class</a>
                            <a href="#" class="btn btn-secondary view-membership">View Membership Plans</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to body
        const modalContainer = document.createElement('div');
        modalContainer.innerHTML = modalHTML;
        document.body.appendChild(modalContainer.firstElementChild);
        
        // Show modal
        const modal = document.getElementById('programModal');
        modal.classList.add('show');
        
        // Close modal when clicking on close button or outside the modal
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', closeModal);
        
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Book class button event
        const bookClassBtn = modal.querySelector('.book-class');
        bookClassBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Check if user is logged in
            if (localStorage.getItem('token')) {
                // If logged in, show classes modal
                closeModal();
                const classesModal = document.getElementById('classesModal');
                if (classesModal) {
                    classesModal.classList.add('show');
                } else {
                    alert('Please log in to book classes');
                }
            } else {
                // If not logged in, show login modal
                closeModal();
                const loginModal = document.getElementById('loginModal');
                loginModal.classList.add('show');
            }
        });
        
        // View membership button event
        const viewMembershipBtn = modal.querySelector('.view-membership');
        viewMembershipBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
            window.location.href = 'membership.html';
        });
        
        function closeModal() {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }
});