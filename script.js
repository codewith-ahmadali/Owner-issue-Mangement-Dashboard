const outputBox = document.querySelector('.output');
const buildingNumber = document.getElementById('building-no');
const filterBtn = document.querySelector('.filter-btn');
const severityLevel = document.getElementById('severity');
const fullListBtn = document.querySelector('.fulllist-btn');
const URL = 'building-watch-data.json';
let allData=null;

fetch(URL)
.then((response)=>{
    if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
})

.then((data)=>{
    allData=data;
    populate(data);
    displayall(data.issues);
})
.catch((error) => {
    console.error('Fetch failed:', error); // 3. Catch network/JSON errors
});


function populate(obj){

    for(const build of obj.buildings)
    {
    const option1 = document.createElement('option');
    option1.textContent=build.id;
    option1.value=build.id;
    buildingNumber.appendChild(option1);
    }

    const uniqueSeverities = [...new Set(obj.issues.map((issue) => issue.severity))];
    for (const sev of uniqueSeverities) {
    const option2 = document.createElement('option');
    option2.textContent = sev;
    option2.value = sev;
    severityLevel.appendChild(option2);
}

}

function outputHeading(){
    const headingLine = document.createElement('div');
    outputBox.appendChild(headingLine);
    const headings= ['Building Number','Room Number','Severity Type','Severity Level','Complain Status' , 'Full Detail']
    for(const head of headings){
        const heading = document.createElement('h2');
        heading.textContent=head;
        headingLine.appendChild(heading);

    }
}

function displayall(obj){
    outputBox.innerHTML='';
        outputHeading();
        for(const ob of obj){
        const issueLine = document.createElement('div');
        outputBox.appendChild(issueLine);
        const buildData =document.createElement('data');
        const roomData =document.createElement('data');
        const typeData =document.createElement('data');
        const levelData =document.createElement('data');
        const statusData =document.createElement('data');
        const btnData=document.createElement('data');
        const viewBtn= document.createElement('button');

        buildData.textContent =ob.buildingId;
        buildData.value=ob.buildingId;
        roomData.textContent=ob.unit;
        roomData.value=ob.unit;
        typeData.textContent=ob.category;
        typeData.value=ob.category;
        levelData.textContent=ob.severity;
        levelData.value=ob.severity;
        statusData.textContent=ob.status;
        statusData.value=ob.status;
        viewBtn.textContent='Detail';
        viewBtn.type='button';
        viewBtn.className='view-detail';
        viewBtn.value=ob.id;

        issueLine.appendChild(buildData);
        issueLine.appendChild(roomData);
        issueLine.appendChild(typeData);
        issueLine.appendChild(levelData);
        issueLine.appendChild(statusData);
        btnData.appendChild(viewBtn);
        issueLine.appendChild(btnData);
    }
}


filterBtn.addEventListener('click', (e) => {
  if (!allData) return;

  const selectedBuilding = buildingNumber.value;
  const selectedSeverity = severityLevel.value;

  const filtered = allData.issues.filter((issue) => {
    const matchBuilding = !selectedBuilding || selectedBuilding === 'all' || issue.buildingId === selectedBuilding;
    const matchSeverity = !selectedSeverity || selectedSeverity === 'all' || issue.severity === selectedSeverity;
    return matchBuilding && matchSeverity;
  });

  displayall(filtered);
});

fullListBtn.addEventListener('click',()=>{
    displayall(allData.issues)
})






const detailModal = document.getElementById('detail-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal');

if (outputBox && detailModal) {
  outputBox.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-detail');
    if (!btn || !allData) return;

    const issue = allData.issues.find((item) => item.id === btn.value);
    if (!issue) return;

    modalTitle.textContent = `${issue.id}: ${issue.title}`;
    modalBody.innerHTML = `
      <p><strong>Building:</strong> ${issue.buildingName} (${issue.buildingId})</p>
      <p><strong>Unit / Location:</strong> ${issue.unit}</p>
      <p><strong>Category:</strong> ${issue.category}</p>
      <p><strong>Severity:</strong> ${issue.severity}</p>
      <p><strong>Status:</strong> ${issue.status}</p>
      <p><strong>Reported By:</strong> ${issue.reportedBy}</p>
      <p><strong>Assigned To:</strong> ${issue.assignedTo}</p>
      <p><strong>Reported Date:</strong> ${new Date(issue.createdAt).toLocaleString()}</p>
      <p><strong>Description:</strong> ${issue.description}</p>
    `;

    detailModal.showModal();
  });

  closeModalBtn.addEventListener('click', () => detailModal.close());

  // Close when clicking outside the popup box on the blurred backdrop
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) detailModal.close();
  });
}
